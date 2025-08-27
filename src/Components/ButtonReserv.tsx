import { useState } from 'react';

const ButtonReserv = () => {
    
    const [isDisabled, setIsDisabled] = useState(false);

    const handleReserve = () => {
        setIsDisabled(true);
    };

    return (
        <button onClick={handleReserve} disabled={isDisabled}>
            Забронировать
        </button>
    )
}

export default ButtonReserv