import works from "./works.json";

export function PortfolioCards() {
  return works.map(work => (
    <figure key={work.id} data-id={work.id} data-group={work.group}>
      <button className="artImage" aria-labelledby={"name" + work.id} aria-haspopup="dialog">
        <img loading="lazy" decoding="async" src={work.image} alt={work.alt} />
      </button>
      <figcaption>
        <strong id={"name" + work.id}><span lang="ru">{work.title}</span><span lang="en">{work.en}</span></strong>
        <small><span lang="ru">{work.category}</span><span lang="en">{work.categoryEn}</span></small>
      </figcaption>
      <p data-en={work.us} hidden>{work.ru}</p>
    </figure>
  ));
}
