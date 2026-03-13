function Resume() {
  return (
    <section>
      <h2>Resume</h2>
      <a href="/Users/rushikeshgarud/Downloads/Rushikesh Garud .pdf" onClick={(e) => {
        e.preventDefault();
        window.open("/Users/rushikeshgarud/Downloads/Rushikesh Garud .pdf", "_blank");
      }}> 
         My Resume
      </a>
    </section>
  );
}

export default Resume;