import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js';
import { getFirestore, collection, addDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const sampleCourses = [
  {
    title: 'Kreativ-Workshop: Töpfern für Anfänger',
    description: 'Lernt die Grundlagen des Töpferns und gestaltet eure eigenen kleinen Kunstwerke.',
    date: '2024-07-20T10:00:00',
  },
  {
    title: 'Abenteuer im Wald: Eine Nachtwanderung',
    description: 'Entdeckt mit uns den Wald bei Nacht und lauscht den Geräuschen der Natur.',
    date: '2024-07-25T20:00:00',
  },
  {
    title: 'Kochkurs: Pizza selber machen',
    description: 'Von der Teigherstellung bis zum Belag – hier werdet ihr zum Pizzabäcker.',
    date: '2024-08-02T14:00:00',
  },
  {
    title: 'Sport & Spiel: Das große Sommer-Turnier',
    description: 'Beweist euer Können bei verschiedenen sportlichen Herausforderungen und Teamspielen.',
    date: '2024-08-10T11:00:00',
  }
];

async function addSampleData() {
  try {
    for (const course of sampleCourses) {
      await addDoc(collection(db, 'activities'), course);
      console.log(`Kurs '${course.title}' wurde hinzugefügt.`);
    }
    console.log('Beispieldaten erfolgreich in Firestore geladen.');
  } catch (error) {
    console.error('Fehler beim Hinzufügen der Beispieldaten: ', error);
  }
}

addSampleData();
