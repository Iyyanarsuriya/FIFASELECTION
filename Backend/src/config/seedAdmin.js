import User from '../models/User.js';

export async function seedAdminUser() {
  const existing = await User.findOne({ where: { email: 'admin@gmail.com' } });
  if (!existing) {
    await User.create({
      fullName: 'Admin',
      email: 'admin@gmail.com',
      password: 'admin',
      role: 'admin',
      clubOrOrganization: 'World Sports Connect',
      surnameFirstNameDobKey: 'BORA Yesilkaynak 02/07/1968',
      surname: 'BORA',
      firstName: 'Yesilkaynak',
      dateOfBirth: '1968-07-02',
      countryOfBirth: 'Venezuela',
      sex: 'M',
      height: 1.75,
    });
    console.log('Seeded default admin user: admin@gmail.com');
  }
}
