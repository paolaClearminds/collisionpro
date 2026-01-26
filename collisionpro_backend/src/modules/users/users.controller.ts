import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FilterUserDto } from './dto/filter-user.dto';
import { UpdateAvatarDto } from './dto/update-avatar.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersSwagger } from './swagger/users.swagger';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsersSwagger.create()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UsersSwagger.findAll()
  async findAll(@Query() filterUserDto: FilterUserDto) {
    return this.usersService.findAll(filterUserDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @UsersSwagger.findMe()
  async findMe(@Request() req: any) {
    // Buscar usuario por auth_user_id desde el token
    const user = await this.usersService.findByAuthUserId(req.user.id);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return user;
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @UsersSwagger.findOne()
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(parseInt(id));
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UsersSwagger.update()
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(parseInt(id), updateUserDto);
  }

  @Patch(':id/avatar')
  @UseGuards(JwtAuthGuard)
  @UsersSwagger.updateAvatar()
  async updateAvatar(
    @Param('id') id: string,
    @Body() updateAvatarDto: UpdateAvatarDto,
  ) {
    return this.usersService.updateAvatar(parseInt(id), updateAvatarDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @UsersSwagger.remove()
  async remove(@Param('id') id: string) {
    return this.usersService.remove(parseInt(id));
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UsersSwagger.logout()
  async logout(@Request() req: any) {
    await this.usersService.logout(req.user.id);
    return { message: 'Sesión cerrada exitosamente' };
  }

  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  @UsersSwagger.changePassword()
  async changePassword(
    @Request() req: any,
    @Body() changePasswordDto: { currentPassword: string; newPassword: string },
  ) {
    await this.usersService.changePassword(
      req.user.id,
      changePasswordDto.currentPassword,
      changePasswordDto.newPassword,
    );
    return { message: 'Contraseña actualizada exitosamente' };
  }
}
