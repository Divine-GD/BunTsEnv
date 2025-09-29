// import { GprofileModel } from "@Gschema/profile.schema";
export const profilesDomains = async (): Promise<string[]> => {
   // const domains =  await GprofileModel.find().select('Domain -_id').lean();
   return ["google.com"];
}