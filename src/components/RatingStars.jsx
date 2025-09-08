export default function RatingStars({value=0}){
  const stars = [1,2,3,4,5].map(i=> i<=Math.round(value) ? '★' : '☆').join(' ')
  return <span className="rating" aria-label={`Calificación ${value} de 5`}>{stars}</span>
}
