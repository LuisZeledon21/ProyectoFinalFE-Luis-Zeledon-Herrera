import "../styles/InfoCards.css"

const InfoCard = ({ titulo, numero }) => {
  return (
    <div>
        <div className="info-box">
            <h4>{titulo}</h4>
            <p>{numero}</p>
        </div>
    </div>
  );
};

export default InfoCard;
