const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.json({
        success: false,
        message: "Unauthorized userId missing"
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found in DB"
      });
    }

    const { name, phone, gender, dob, address } = req.body;

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (gender) user.gender = gender;
    if (dob) user.dob = dob;

    if (address && typeof address === "object") {
      user.address = {
        ...user.address,
        ...address
      };
    }

    await user.save();

    res.json({
      success: true,
      message: "Profile Updated",
      user
    });

  } catch (error) {
    console.log("UPDATE ERROR:", error);
    res.json({
      success: false,
      message: error.message
    });
  }
};