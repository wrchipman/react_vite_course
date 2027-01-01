function NoticeBox({ heading, tone = "info", children }) {
  return (
    <section>
      <h2>{heading}</h2>
      <small>{tone}</small>
      {children}
    </section>
  );
}

export default function NoticeBoard() {
  return (
    <main>
      <NoticeBox heading="Hours">
        <p>Open 9 to 5</p>
      </NoticeBox>
      <NoticeBox heading="Bring">
        <ul>
          <li>Library card</li>
          <li>A bag</li>
        </ul>
      </NoticeBox>
      <NoticeBox heading="Closed Friday" tone="warning">
        <p>Floor repairs</p>
      </NoticeBox>
    </main>
  );
}
