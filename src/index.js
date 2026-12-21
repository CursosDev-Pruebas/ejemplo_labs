// Lab 01: función auto invocada (IIFE) que muestra la hora actual en varias ciudades.
(() => {
  const HOME_CITY = { name: 'Lima', timeZone: 'America/Lima' };

  const OTHER_CITIES = [
    { name: 'Los Ángeles', timeZone: 'America/Los_Angeles' },
    { name: 'Madrid', timeZone: 'Europe/Madrid' },
    { name: 'New York', timeZone: 'America/New_York' },
    { name: 'Buenos Aires', timeZone: 'America/Argentina/Buenos_Aires' },
  ];

  const currentDate = new Date();

  const formatTime = (timeZone) =>
    new Intl.DateTimeFormat('es-PE', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(currentDate);

  const describeCity = ({ name, timeZone }) => `${name}: ${formatTime(timeZone)}`;

  console.log(`Hora actual en ${describeCity(HOME_CITY)}`);
  console.log('Hora actual en el resto de ciudades:');
  OTHER_CITIES.map(describeCity).forEach((line) => console.log(`- ${line}`));
})();
