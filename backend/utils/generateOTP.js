const generateOTP = () => {
  // random 6-digit number, zero-padded (e.g. "042519")
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export default generateOTP;