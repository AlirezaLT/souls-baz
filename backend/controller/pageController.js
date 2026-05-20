import path, { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const FRONTEND_DIR = path.join(__dirname, '../../frontend');

const pageController = {
  home: (req, res) => res.sendFile('./HTML/home.html', { root: FRONTEND_DIR }),
  download: (req, res) => res.sendFile('./HTML/download.html', { root: FRONTEND_DIR }),
  mode: (req, res) => res.sendFile('./HTML/mod-DM.html', { root: FRONTEND_DIR }),

};

export default pageController;