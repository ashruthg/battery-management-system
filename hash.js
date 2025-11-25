import bcrypt from 'bcrypt'
const password = 'admin123'
const saltRounds = 10
const getHashedPassword = async () => {
    return await bcrypt.hash(password, saltRounds)
}
const hashedPassword = await getHashedPassword()
console.log('hashed password: ',hashedPassword)