import { model, models, Schema } from "mongoose";

export interface Iuser extends Document {
  _id?: string;
  name: string;
  email: string 
}

const UserSchema = new Schema<Iuser>(
  {
    name: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true
    },
  },
  { timestamps: true },
);

export const User = models.User<Iuser> || model("User", UserSchema);

export default User;
