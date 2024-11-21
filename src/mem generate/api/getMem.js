export const getMem = async () => {
  const response = await fetch("https://api.imgflip.com/get_memes");
  return response.json();
};
