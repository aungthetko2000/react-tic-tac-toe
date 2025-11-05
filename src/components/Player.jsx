import { useState } from "react";

export default function Player({ initialName, symbol }) {

    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = () => {
        setIsEditing((editing) => !editing);
    };

    let editableName = <span className="player-name">{playerName}</span>

    if(isEditing) {
        editableName = <input type="text" 
            required 
            value={playerName} 
            onChange={(e) => setPlayerName(e.target.value)}/>
    }

    return (
        <li>
        <span className="player">
            {editableName}
            <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handleEdit}>{isEditing ? 'Save' : 'Edit'}</button>
        </li>
    );
}
