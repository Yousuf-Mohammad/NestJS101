import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from '../user.type';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop( { required: true }) // This decorator indicates that the property is required
  fName!: string; // The exclamation mark indicates that the property is required and will be initialized later

  @Prop( { required: true })
  lName!: string;

  @Prop( { required: true , unique: true }) // The unique option ensures that the email must be unique in the database
  email!  : string;

  @Prop( { required: true })
  password!: string;

  @Prop({default: Role.Student}) // Set default role to Student
  role!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
