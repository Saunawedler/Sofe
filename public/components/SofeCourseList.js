import { db } from '../main.js';
import { doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { themeStyles } from '../theme.js';

class SofeCourseList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      ${themeStyles}
      <style>
        :host {
            display: block;
            padding: 1rem 0;
        }
        .controls {
            display: flex;
            gap: 1.5rem;
            align-items: center;
            margin-bottom: 2.5rem;
            flex-wrap: wrap;
            padding: 1.5rem;
            background-color: var(--surface-color);
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow-soft);
        }
        .controls label {
            font-weight: 600;
            color: var(--text-color);
        }
        .controls select {
            padding: 0.8rem 1.2rem;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            font-size: 1rem;
            background-color: var(--surface-color);
            color: var(--text-color);
            cursor: pointer;
            transition: border-color 0.3s, box-shadow 0.3s;
        }
        .controls select:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
        }
        ul {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 2rem;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        }
      </style>
      <div class="controls">
          <label for="sort-by">Sortieren nach:</label>
          <select id="sort-by">
              <option value="date">Datum</option>
              <option value="age">Alter (von)</option>
          </select>
          <label for="filter-location">Ort:</label>
          <select id="filter-location">
              <option value="all">Alle Orte</option>
          </select>
      </div>
      <ul id="course-list"></ul>
    `;
    this.allCourses = [];
  }

  setCourses(courses) {
    this.allCourses = courses;
    this.populateLocationFilter();
    this.applyFiltersAndSorting();
  }

  applyFiltersAndSorting() {
    const sortByValue = this.shadowRoot.querySelector('#sort-by').value;
    const filterLocationValue = this.shadowRoot.querySelector('#filter-location').value;

    let processedCourses = [...this.allCourses];

    if (filterLocationValue !== 'all') {
        processedCourses = processedCourses.filter(course => course.location === filterLocationValue);
    }

    processedCourses.sort((a, b) => {
        if (sortByValue === 'age') {
            return parseInt(a.age.from, 10) - parseInt(b.age.from, 10);
        }
        // Default to date sort
        return new Date(a.date) - new Date(b.date);
    });

    this.render(processedCourses);
  }

  populateLocationFilter() {
      const filterElement = this.shadowRoot.querySelector('#filter-location');
      const currentVal = filterElement.value;
      const locations = new Set(this.allCourses.map(course => course.location).filter(Boolean));

      // Clear old options
      while (filterElement.children.length > 1) {
          filterElement.removeChild(filterElement.lastChild);
      }

      locations.forEach(location => {
          const option = document.createElement('option');
          option.value = location;
          option.textContent = location;
          filterElement.appendChild(option);
      });
      filterElement.value = currentVal;
  }

  render(coursesToRender) {
      const courseListElement = this.shadowRoot.getElementById('course-list');
      courseListElement.innerHTML = ''; // Clear existing list

      coursesToRender.forEach(course => {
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
              // The real-time listener in main.js will automatically update the view.
          } catch (error) {
              console.error("Fehler beim Löschen des Dokuments: ", error);
              alert("Fehler beim Löschen des Kurses.");
          }
      }
  }

  connectedCallback() {
      const sortBy = this.shadowRoot.querySelector('#sort-by');
      const filterLocation = this.shadowRoot.querySelector('#filter-location');

      sortBy.addEventListener('change', () => this.applyFiltersAndSorting());
      filterLocation.addEventListener('change', () => this.applyFiltersAndSorting());

      this.shadowRoot.addEventListener('delete-course', (e) => {
          this.handleDelete(e.detail.courseId);
      });
      
      this.shadowRoot.addEventListener('item-expanding', (e) => {
        const expandingItemId = e.detail.courseId;
        const allItems = this.shadowRoot.querySelectorAll('sofe-course-item');
        
        allItems.forEach(item => {
            if (item.courseId === expandingItemId) {
                if (item.hasAttribute('expanded')) {
                    item.collapse();
                } else {
                    item.expand();
                }
            } else {
                item.collapse();
            }
        });
    });
  }

  static get observedAttributes() {
      return ['is-admin'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
      if (name === 'is-admin' && this.allCourses.length > 0) {
          this.applyFiltersAndSorting();
      }
  }
}

customElements.define('sofe-course-list', SofeCourseList);
