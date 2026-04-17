import { Body, Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginAuthDto } from './dto/login-auth-dto';

@Controller('auth')
export class AuthController {
    constructor(
           private readonly authService:AuthService
    ){}
    
   @Get()
    signIn(@Body() loginDto:loginAuthDto){
        // call the service auth 
        return this.authService.signIn(loginDto)
          
    }
}
