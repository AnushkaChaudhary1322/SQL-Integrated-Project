const bcrypt = require('bcrypt');
const User = require('../ModelsSQL/UserModelSQL'); 


const handleError = (res, error) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error', error: error.message });
};


module.exports = {
  createUser: async (req, res) => {
    try {
      const { username, email, password, isAdmin } = req.body;

     
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use' });
      }

    
      const hashedPassword = await bcrypt.hash(password, 10);

      
      const user = await User.create({
        username,
        email,
        password: hashedPassword,
        isAdmin: isAdmin || false,
      });

      res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
      handleError(res, error);
    }
  },

 
  getAllUsers: async (req, res) => {
    try {
      const users = await User.findAll({ attributes: { exclude: ['password'] } });
      res.status(200).json(users);
    } catch (error) {
      handleError(res, error);
    }
  },

 
  getUserById: async (req, res) => {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id, { attributes: { exclude: ['password'] } });

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(user);
    } catch (error) {
      handleError(res, error);
    }
  },

 
  updateUser: async (req, res) => {
    try {
      const { id } = req.params;
      const { username, email, password, isAdmin } = req.body;

      const user = await User.findByPk(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const hashedPassword = password ? await bcrypt.hash(password, 10) : user.password;

      await user.update({
        username: username || user.username,
        email: email || user.email,
        password: hashedPassword,
        isAdmin: isAdmin !== undefined ? isAdmin : user.isAdmin,
      });

      res.status(200).json({ message: 'User updated successfully', user });
    } catch (error) {
      handleError(res, error);
    }
  },



  // Delete a user
  deleteUser: async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      await user.destroy();
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      handleError(res, error);
    }
  },





  // Login
  loginUser: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      res.status(200).json({ message: 'Login successful', user: { id: user.id, username: user.username, email: user.email, isAdmin: user.isAdmin } });
    } catch (error) {
      handleError(res, error);
    }
  },
};
