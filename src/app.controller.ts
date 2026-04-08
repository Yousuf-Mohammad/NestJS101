import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller() // decorator that marks the class as a controller that can handle incoming HTTP requests and return responses
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // decorator that marks the method as a handler for GET requests to the root path ('/')
  getHello(): string {
    return this.appService.getHello();
  }
}
