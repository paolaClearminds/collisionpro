import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponse } from './interfaces/auth-response.interface';

@Injectable()
export class AuthService {
  constructor(private supabaseService: SupabaseService) {}

  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    const { email, password, fullName, phone } = registerDto;

    try {
      // Crear usuario en Supabase Auth
      const { data: authData, error: authError } = await this.supabaseService
        .getAdminClient()
        .auth.admin.createUser({
          email,
          password,
          email_confirm: false, // Requiere confirmación de email
          user_metadata: {
            full_name: fullName,
            phone: phone,
          },
        });

      if (authError) {
        if (authError.message.includes('already registered')) {
          throw new ConflictException(
            'El correo electrónico ya está registrado',
          );
        }
        throw new BadRequestException(
          `Error al registrar usuario: ${authError.message}`,
        );
      }

      if (!authData.user) {
        throw new BadRequestException('Error al crear el usuario');
      }

      // Iniciar sesión para obtener tokens
      const { data: sessionData, error: sessionError } =
        await this.supabaseService.getClient().auth.signInWithPassword({
          email,
          password,
        });

      if (sessionError || !sessionData.session) {
        throw new UnauthorizedException(
          'Error al iniciar sesión después del registro',
        );
      }

      return {
        accessToken: sessionData.session.access_token,
        refreshToken: sessionData.session.refresh_token,
        user: {
          id: authData.user.id,
          email: authData.user.email!,
          fullName: authData.user.user_metadata?.full_name,
          avatarUrl: authData.user.user_metadata?.avatar_url,
          emailVerified: authData.user.email_confirmed_at !== null,
        },
      };
    } catch (error) {
      if (
        error instanceof ConflictException ||
        error instanceof BadRequestException ||
        error instanceof UnauthorizedException
      ) {
        throw error;
      }
      throw new BadRequestException(
        `Error al registrar usuario: ${error.message}`,
      );
    }
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const { email, password } = loginDto;

    try {
      const { data, error } = await this.supabaseService
        .getClient()
        .auth.signInWithPassword({
          email,
          password,
        });

      if (error || !data.session) {
        throw new UnauthorizedException('Credenciales inválidas');
      }

      return {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        user: {
          id: data.user.id,
          email: data.user.email!,
          fullName: data.user.user_metadata?.full_name,
          avatarUrl: data.user.user_metadata?.avatar_url,
          emailVerified: data.user.email_confirmed_at !== null,
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Error al iniciar sesión');
    }
  }

  async validateUser(email: string, password: string): Promise<any> {
    try {
      const { data, error } = await this.supabaseService
        .getClient()
        .auth.signInWithPassword({
          email,
          password,
        });

      if (error || !data.user) {
        return null;
      }

      return {
        id: data.user.id,
        email: data.user.email,
        emailVerified: data.user.email_confirmed_at !== null,
      };
    } catch {
      return null;
    }
  }
}
