import mongoose from 'mongoose';
import {cdsSchema} from '@schema/cds.schema';
const profileSchema = new mongoose.Schema({
    IPCD: { type: String, required: true, unique: true },
    Authorization: { type: String, required: true },
    Domain: { type: String, required: true, unique: true },
    Email: { type: String, required: true, unique: true },
    CDs: cdsSchema,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
})

export const GprofileModel = mongoose.model('Gprofiles', profileSchema);