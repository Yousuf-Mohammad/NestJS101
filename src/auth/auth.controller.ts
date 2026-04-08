import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDTO } from './dto/registerUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService , private readonly userService: UserService) {}


  @Post('register')
  async register(@Body() registerDTO: RegisterUserDTO) {
    return this.authService.registerUser(registerDTO);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.loginUser(body.email, body.password);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {

    const userId = req.user.sub; // Access the user ID from the decoded JWT payload

    const user = await this.userService.findById(userId); // Fetch the user from the database using the ID
    console.log(user )
    return {
      email: user?.email,
      fName: user?.fName,
      lName: user?.lName,
      role: user?.role,
    
    }; // This will contain the decoded JWT payload
  }
}
