
class SofeCourseList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
            display: block;
            padding: 2rem;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        h2 {
            color: var(--primary-color, #333);
            font-size: 2.5rem;
            text-align: center;
            margin-bottom: 2rem;
        }
        ul {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 2rem;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        }
      </style>
      <div class="container">
        <h2>Unsere Angebote</h2>
        <ul id="course-list"></ul>
      </div>
    `;
  }

  setCourses(courses) {
    const courseListElement = this.shadowRoot.getElementById('course-list');
    courseListElement.innerHTML = ''; // Clear existing list
    courses.forEach(course => {
      const courseItem = document.createElement('sofe-course-item');
      courseItem.setCourse(course);
      courseListElement.appendChild(courseItem);
    });
  }
}

customElements.define('sofe-course-list', SofeCourseList);
