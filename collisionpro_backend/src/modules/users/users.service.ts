import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FilterUserDto } from './dto/filter-user.dto';
import { UpdateAvatarDto } from './dto/update-avatar.dto';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private supabaseService: SupabaseService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { email, password, full_name, role, branch_id, avatar_url, status } =
      createUserDto;

    // Verificar que el email no exista
    const existingUser = await this.prisma.users.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // Verificar que el rol existe si se proporciona
    let roleId: bigint | null = null;
    if (role) {
      const roleRecord = await this.prisma.roles.findFirst({
        where: { name: role.toUpperCase() },
      });
      if (!roleRecord) {
        throw new NotFoundException(
          `El rol "${role}" no existe. Roles disponibles: ADMIN, ASESOR, CLIENTE`,
        );
      }
      roleId = roleRecord.id;
    }

    // Verificar que la sucursal existe si se proporciona
    if (branch_id) {
      const branch = await this.prisma.branches.findUnique({
        where: { id: BigInt(branch_id) },
      });
      if (!branch) {
        throw new NotFoundException('La sucursal especificada no existe');
      }
    }

    try {
      // Crear usuario en Supabase Auth
      const { data: authData, error: authError } = await this.supabaseService
        .getAdminClient()
        .auth.admin.createUser({
          email,
          password,
          email_confirm: true, // Para usuarios creados por admin, confirmar email
          user_metadata: {
            full_name: full_name,
          },
        });

      if (authError) {
        throw new BadRequestException(
          `Error al crear usuario en auth: ${authError.message}`,
        );
      }

      if (!authData.user) {
        throw new BadRequestException('Error al crear el usuario');
      }

      // Crear usuario en la base de datos
      const user = await this.prisma.users.create({
        data: {
          auth_user_id: authData.user.id,
          email,
          full_name,
          role_id: roleId,
          branch_id: branch_id ? BigInt(branch_id) : null,
          avatar_url: avatar_url || null,
          status: status || 'ACTIVE',
        },
        include: {
          roles: true,
          branches: true,
        },
      });

      return this.mapPrismaUserToResponse(user);
    } catch (error) {
      if (
        error instanceof ConflictException ||
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new BadRequestException(`Error al crear usuario: ${error.message}`);
    }
  }

  async findAll(filterUserDto: FilterUserDto) {
    const {
      email,
      fullName,
      role,
      branch_id,
      status,
      page = 1,
      limit = 10,
    } = filterUserDto;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (email) {
      where.email = {
        contains: email,
        mode: 'insensitive',
      };
    }

    if (fullName) {
      where.full_name = {
        contains: fullName,
        mode: 'insensitive',
      };
    }

    if (role) {
      const roleRecord = await this.prisma.roles.findFirst({
        where: { name: role.toUpperCase() },
      });
      if (roleRecord) {
        where.role_id = roleRecord.id;
      } else {
        // Si el rol no existe, retornar lista vacía
        return {
          users: [],
          total: 0,
          page,
          limit,
          totalPages: 0,
        };
      }
    }

    if (branch_id) {
      where.branch_id = BigInt(branch_id);
    }

    if (status) {
      where.status = status;
    }

    const [users, total] = await Promise.all([
      this.prisma.users.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          created_at: 'desc',
        },
        include: {
          roles: {
            select: {
              id: true,
              name: true,
            },
          },
          branches: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),
      this.prisma.users.count({ where }),
    ]);

    return {
      users: users.map((user) => this.mapPrismaUserToResponse(user)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { id: BigInt(id) },
      include: {
        roles: {
          select: {
            id: true,
            name: true,
            permissions: true,
          },
        },
        branches: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return this.mapPrismaUserToResponse(user);
  }

  async findByEmail(email: string) {
    const user = await this.prisma.users.findUnique({
      where: { email },
      include: {
        roles: true,
        branches: true,
      },
    });

    return user ? this.mapPrismaUserToResponse(user) : null;
  }

  async findByAuthUserId(authUserId: string) {
    const user = await this.prisma.users.findFirst({
      where: { auth_user_id: authUserId },
      include: {
        roles: {
          select: {
            id: true,
            name: true,
            permissions: true,
          },
        },
        branches: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return user ? this.mapPrismaUserToResponse(user) : null;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    // Verificar que el email no esté en uso por otro usuario
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.prisma.users.findUnique({
        where: { email: updateUserDto.email },
      });
      if (existingUser && existingUser.id !== BigInt(id)) {
        throw new ConflictException('El correo electrónico ya está en uso');
      }
    }

    // Verificar que el rol existe si se proporciona
    let roleId: bigint | null = null;
    if (updateUserDto.role !== undefined) {
      if (updateUserDto.role) {
        const roleRecord = await this.prisma.roles.findFirst({
          where: { name: updateUserDto.role.toUpperCase() },
        });
        if (!roleRecord) {
          throw new NotFoundException(
            `El rol "${updateUserDto.role}" no existe. Roles disponibles: ADMIN, ASESOR, CLIENTE`,
          );
        }
        roleId = roleRecord.id;
      } else {
        roleId = null; // Si se envía null o string vacío, quitar el rol
      }
    }

    // Verificar que la sucursal existe si se proporciona
    if (updateUserDto.branch_id) {
      const branch = await this.prisma.branches.findUnique({
        where: { id: BigInt(updateUserDto.branch_id) },
      });
      if (!branch) {
        throw new NotFoundException('La sucursal especificada no existe');
      }
    }

    const updateData: any = {};

    if (updateUserDto.email) {
      updateData.email = updateUserDto.email;
    }

    if (updateUserDto.full_name !== undefined) {
      updateData.full_name = updateUserDto.full_name;
    }

    if (updateUserDto.role !== undefined) {
      updateData.role_id = roleId;
    }

    if (updateUserDto.branch_id !== undefined) {
      updateData.branch_id = updateUserDto.branch_id
        ? BigInt(updateUserDto.branch_id)
        : null;
    }

    if (updateUserDto.avatar_url !== undefined) {
      updateData.avatar_url = updateUserDto.avatar_url;
    }

    if (updateUserDto.status !== undefined) {
      updateData.status = updateUserDto.status;
    }

    // Actualizar en Supabase Auth si cambió el email
    if (updateUserDto.email && user.auth_user_id) {
      try {
        await this.supabaseService
          .getAdminClient()
          .auth.admin.updateUserById(user.auth_user_id, {
            email: updateUserDto.email,
            user_metadata: {
              full_name: updateUserDto.full_name || user.full_name,
            },
          });
      } catch (error) {
        // Si falla la actualización en Supabase, continuar con Prisma
        console.error('Error al actualizar usuario en Supabase Auth:', error);
      }
    }

    const updatedUser = await this.prisma.users.update({
      where: { id: BigInt(id) },
      data: updateData,
      include: {
        roles: {
          select: {
            id: true,
            name: true,
            permissions: true,
          },
        },
        branches: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return this.mapPrismaUserToResponse(updatedUser);
  }

  async updateAvatar(id: number, updateAvatarDto: UpdateAvatarDto) {
    const updatedUser = await this.prisma.users.update({
      where: { id: BigInt(id) },
      data: {
        avatar_url: updateAvatarDto.avatarUrl,
      },
      include: {
        roles: true,
        branches: true,
      },
    });

    return this.mapPrismaUserToResponse(updatedUser);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);

    // Eliminar de Supabase Auth si tiene auth_user_id
    if (user.auth_user_id) {
      try {
        await this.supabaseService
          .getAdminClient()
          .auth.admin.deleteUser(user.auth_user_id);
      } catch (error) {
        console.error('Error al eliminar usuario de Supabase Auth:', error);
      }
    }

    // Eliminar de la base de datos
    await this.prisma.users.delete({
      where: { id: BigInt(id) },
    });
  }

  async logout(userId: string): Promise<void> {
    try {
      await this.supabaseService
        .getAdminClient()
        .auth.admin.signOut(userId, 'global');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    try {
      // Obtener el usuario actual
      const { data: userData, error: userError } = await this.supabaseService
        .getAdminClient()
        .auth.admin.getUserById(userId);

      if (userError || !userData.user) {
        throw new BadRequestException('Usuario no encontrado');
      }

      // Verificar la contraseña actual
      const { error: verifyError } = await this.supabaseService
        .getClient()
        .auth.signInWithPassword({
          email: userData.user.email!,
          password: currentPassword,
        });

      if (verifyError) {
        throw new BadRequestException('La contraseña actual es incorrecta');
      }

      // Actualizar la contraseña
      const { error: updateError } = await this.supabaseService
        .getAdminClient()
        .auth.admin.updateUserById(userId, {
          password: newPassword,
        });

      if (updateError) {
        throw new BadRequestException(
          `Error al actualizar la contraseña: ${updateError.message}`,
        );
      }
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Error al cambiar la contraseña');
    }
  }

  private mapPrismaUserToResponse(user: any) {
    return {
      id: Number(user.id),
      auth_user_id: user.auth_user_id,
      email: user.email,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
      status: user.status,
      last_login: user.last_login,
      created_at: user.created_at,
      role: user.roles
        ? {
            id: Number(user.roles.id),
            name: user.roles.name,
            permissions: user.roles.permissions,
          }
        : null,
      branch: user.branches
        ? {
            id: Number(user.branches.id),
            name: user.branches.name,
            city: user.branches.city,
          }
        : null,
    };
  }
}
