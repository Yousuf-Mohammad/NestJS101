import { IsEmail, IsString, MinLength } from 'class-validator';
export class RegisterUserDTO {
  @IsString()
  @MinLength(2)
  fName!: string ;
  @IsString()
  @MinLength(2)
  lName!: string ;
  @IsEmail()
  email!: string ;
  @IsString()
  @MinLength(6)
  password!: string;
}
