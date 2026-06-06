import { Transform } from 'class-transformer';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value
  )
  email!: string;

  @IsString()
  @MinLength(1)
  password!: string;
}

export class LogoutDto {
  @IsString()
  @MinLength(1)
  refresh_token!: string;
}

export class RefreshDto {
  @IsString()
  @MinLength(1)
  refresh_token!: string;
}

export class ChangePasswordDto {
  @IsString()
  @MinLength(1)
  current_password!: string;

  @IsString()
  @MinLength(8)
  new_password!: string;
}
