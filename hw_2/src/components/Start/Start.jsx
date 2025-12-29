const Start = ({ text }) => {
  if (text === false) return null;

  return <p className="overAge">число больше возраста указывать нельзя</p>;
};

export default Start;
