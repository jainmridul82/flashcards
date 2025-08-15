const Card = ({id, question, answer, selectedId, setSelectedId}) => {

    const handleClick = () => {
        setSelectedId(id !== selectedId ? id : null);
    }

    return (
        <div className={selectedId === id ? 'selected' : ''} onClick={() => handleClick()}>
            <p>{selectedId === id ? answer : question}</p>
        </div>
    )
}

export default Card;