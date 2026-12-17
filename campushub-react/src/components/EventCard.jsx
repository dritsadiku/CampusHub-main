function EventCard(props) {
    return (
        <div className="event-card">
            <h3>{props.name}</h3>
            <p>{props.date}</p>
            <p>{props.description}</p>
        </div>
    );
}

export default EventCard;
