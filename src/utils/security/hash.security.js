import bcrypt from "bcryptjs";
export const genrateHash = async ({ plaintext = "", saltRounds = 12 }) => {
    return await bcrypt.hashSync(plaintext, parseInt(saltRounds))
}
export const compareHash = async ({ plaintext = "", hashvalue =  ""}) => {
    return await bcrypt.compareSync(plaintext, hashvalue)
}