export const calculateCityTime = (timezoneOffset: number) => {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const cityTime = new Date(utc + timezoneOffset * 3600000);
  
  return {
    hours: cityTime.getHours(),
    minutes: cityTime.getMinutes(),
    seconds: cityTime.getSeconds(),
  };
};

export const formatTime = (num: number): string => {
  return num < 10 ? `0${num}` : `${num}`;
};

export const calculateAngles = (hours: number, minutes: number, seconds: number) => ({
  hourAngle: (hours % 12) * 30 + minutes * 0.5,
  minuteAngle: minutes * 6,
  secondAngle: seconds * 6,
});