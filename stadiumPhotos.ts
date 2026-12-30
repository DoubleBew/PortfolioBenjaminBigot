// Photos issues de Wikimedia Commons (licences libres), referencees par nom de fichier.
export const stadiumPhotoFiles: Record<string, string> = {
  'Stade Vélodrome': 'Stade_Vélodrome_en_novembre_2021_(1).jpg',
  "Stade Michel d'Ornano": 'Match_Quevilly-Marseille.JPG',
  'Roazhon Park': 'Le_Roazhon_Park_de_jour_en_2021.jpg',
  'Stade de France': 'StadeFranceNationsLeague2018.jpg',
  'Stade de la Beaujoire': 'Stade_de_la_Beaujoire.jpg',
  'Stade du Moustoir': 'Stade_du_Moustoir.jpg',
  'Stade Gerland': 'Matmut_stadium_de_gerland.jpg',
  'Estadio Regional Calvo y Bascuñán': 'Estadio_Regional_Calvo_y_Bascuñán,_2014.jpg',
  'Estadio Monumental David Arellano': 'Estádio_Monumental_-_Colo_Colo_-_Santiago_-_Chile_-_panoramio.jpg',
  'Estadio Nacional Julio Martínez Prádanos': 'Estadio_Nacional_de_Chile_-_vista_desde_Av._Grecia.jpg',
  'Estadio Bicentenario de La Florida': 'Estadio_Municipal.jpg',
  'Estadio Municipal de La Cisterna': 'Estadio_La_Cisterna.JPG',
  'Estadio Zorros del Desierto': 'Estadiozorrosdeldesierto2017-01.jpg',
  'Stadion Bâlgarska Armija': 'Balgarska_Armija_2017.jpg',
  'Stade Marie-Marvingt': 'Stade_le_mans.jpg',
  'Stade du Hazé': 'Stade_du_Hazé_Flers_Orne.jpg',
  'Stadio Giuseppe Meazza': 'San_Siro_(15817752319).jpg',
};

export const getStadiumPhoto = (stadiumName: string) => {
  const file = stadiumPhotoFiles[stadiumName];
  if (!file) return null;
  const encoded = encodeURIComponent(file);
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=800`,
    page: `https://commons.wikimedia.org/wiki/File:${encoded}`,
  };
};
