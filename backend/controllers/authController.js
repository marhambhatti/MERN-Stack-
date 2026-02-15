const User=require("../models/user");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const Register=async (req,res)=>{
    try{
    const {name,email,password}=req.body;
    const userExit= await User.findOne({email});
    if(userExit){
        return res.status(400).json({ message: "User already exists" });
    }
    const passWordBcrypt= await bcrypt.hash(password,10);

    const create=await User.create({
        name,email,
        password:passWordBcrypt
    });
    res.status(200).json({
        success:true,
        Message:"User Saved SuccessFully"
    });

    } 
    catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const Login=async (req,res)=>{
     try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });
  }catch (error) {
  console.log("REGISTER ERROR:", error);
  res.status(500).json({ message: error.message });
}

};
module.exports={Register,Login};