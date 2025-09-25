import { Schema } from 'mongoose';
interface CDs {
  name: string;
  id: string;
  iat: Date;
  exp: Date;
}
export const cdsSchema = new Schema<CDs>({
  name: { type: String, required: true },
  id: { type: String, required: true, unique: true },
  iat: { type: Date, required: true },
  exp: { type: Date, required: true },
});
