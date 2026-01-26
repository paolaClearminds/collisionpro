import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { SupabaseService } from '../../supabase/supabase.service';

export interface JwtPayload {
  sub: string;
  email: string;
  iat?: number;
  exp?: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private supabaseService: SupabaseService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // Supabase usa el anonKey para firmar los tokens de acceso
      secretOrKey: configService.get<string>('supabase.anonKey'),
    });
  }

  async validate(payload: JwtPayload) {
    if (!payload || !payload.sub) {
      throw new UnauthorizedException('Token inválido');
    }

    // Verificar que el usuario existe en Supabase
    const { data: userData, error } =
      await this.supabaseService.getAdminClient().auth.admin.getUserById(
        payload.sub,
      );

    if (error || !userData.user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    return {
      id: payload.sub,
      email: payload.email || userData.user.email,
      user: userData.user,
    };
  }
}

