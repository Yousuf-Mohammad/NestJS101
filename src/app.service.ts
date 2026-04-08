import { Injectable } from '@nestjs/common';

@Injectable() //decorator that marks the class as a provider that can be injected into other classes
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
