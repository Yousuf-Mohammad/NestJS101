import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterUserDTO } from 'src/auth/dto/registerUser.dto';
import { Model } from 'mongoose';
import { User, UserDocument } from './Schemas/user.schema';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async registerUser(registerDTO: RegisterUserDTO) {
    try {
      return await this.userModel.create({
        fName: registerDTO.fName,
        lName: registerDTO.lName,
        email: registerDTO.email,
        password: registerDTO.password,
      });
    } catch (error: unknown) {
      const e = error as { code?: number };
      const DuplicateKeyErrorCode = 11000;

      if (e.code === DuplicateKeyErrorCode) {
        throw new ConflictException('Email already exists');
      }

      throw new Error('Failed to register user');
    }
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string) {
    return this.userModel.findOne({ _id: id }).exec();
  }
}
