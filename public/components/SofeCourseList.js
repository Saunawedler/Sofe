
import { db } from '../main.js';
import { doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';

class SofeCourseList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
            display: block;
            padding: 1rem 0;
        }
        ul {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 2rem;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        }
      </style>
      <ul id="course-list"></ul>
    `;
  }

  setCourses(courses) {
    this.courses = courses;
    this.render();
  }

  render() {
      const courseListElement = this.shadowRoot.getElementById('course-list');
      courseListElement.innerHTML = ''; // Clear existing list
      this.courses.forEach(course => {
        const courseItem = document.createElement('sofe-course-item');
        courseItem.setCourse(course);
        if (this.hasAttribute('is-admin')) {
            courseItem.setAttribute('is-admin', '');
        }
        courseListElement.appendChild(courseItem);
      });
  }

  async handleDelete(courseId) {
      if (confirm("Sind Sie sicher, dass Sie diesen Kurs löschen möchten?")) {
          try {
              await deleteDoc(doc(db, "activities", courseId));
              console.log("Dokument erfolgreich gelöscht!");
              // Find the item to remove from the local array
              this.courses = this.courses.filter(course => course.id !== courseId);
              this.render(); // Re-render the list
          } catch (error) {
              console.error("Fehler beim Löschen des Dokuments: ", error);
              alert("Fehler beim Löschen des Kurses.");
          }
      }
  }

  connectedCallback() {
      this.shadowRoot.addEventListener('delete-course', (e) => {
          const { courseId } = e.detail;
          this.handleDelete(courseId);
      });
  }

  static get observedAttributes() {
      return ['is-admin'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
      if (name === 'is-admin') {
          if (this.courses) {
              this.render();
          }
      }
  }
}

customElements.define('sofe-course-list', SofeCourseList);
