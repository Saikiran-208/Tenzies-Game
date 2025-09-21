import React from 'react'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti';
import Die from './die'
import { v4 as uuidv4 } from 'uuid';

const Main = () => {
    const [dice, setDice] = useState(() => allNewDice())
    const [diceCount, setDiceCount] = useState(0)


    const gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)


    useEffect(() => {
       
            gameWon &&
            confetti({
                particleCount: 110,
                spread: 100,
                origin: { y: 0.6 },
            })
        


    }, [gameWon])


    function allNewDice() {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: uuidv4()
            }))

    }
    const rollDice = () => {
        if (!gameWon) {
            setDiceCount(prev => prev + 1)

            setDice(prevDice => prevDice.map(die =>
                die.isHeld ?
                    die :
                    { ...die, value: Math.ceil(Math.random() * 6) }
            ))
        } else {
            setDice(allNewDice())
            setDiceCount(0)
        }
    }

    const hold = (id) => {
        setDice(prev => prev.map(die => die.id === id ?
            { ...die, isHeld: !die.isHeld } :
            die
        ))

    }



    const dieMap = dice.map(dieObj => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
        />))



    return (
        <>

            <div className='bg-blue-950 h-screen w-screen flex justify-center items-center'>
                <div className='bg-zinc-50 h-[500px] w-[1000px] rounded-xl flex flex-col justify-center items-center relative'>
                    <h1 className='font-bold text-4xl absolute top-5'>Tenzies</h1>
                    <p className="absolute top-20 w-100 text-center">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
                    <div className='grid grid-cols-5 grid-rows-2 w-100 gap-5 mx-auto my-auto '>
                        {dieMap}
                    </div>
                    <p></p>
                    <button onClick={rollDice} className='bg-blue-700 text-white text-md font-semibold py-2 w-25 absolute top-95 rounded-md'>{gameWon ? "NewGame" : "Roll"}</button>
                    <p className='font-bold absolute top-110'>You Have clicked {diceCount} {diceCount == 1 ? "Time" : "Times"} !</p>
                </div>
            </div>

        </>
    )
}

export default Main
