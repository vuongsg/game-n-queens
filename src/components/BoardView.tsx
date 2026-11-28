import React from 'react';
import { Grid } from "@material-ui/core"
import "./BoardView.scss"
import styled from 'styled-components';
import { IBoardProps } from '../models/IBoardProps';

const BoardView: React.FC<IBoardProps> = (props) => {
    const { board, getRowClassNames, getCellClassNames, setQueen } = props;
    const CELL_SIZE = "50px";
    const CELL_MEDIUM_SIZE = "42px";
    const CELL_SMALL_SIZE = "36px";
    const CELL_TINY_SIZE = "30px";
    const CELL_SUPER_TINY_SIZE = "28px";
    const WHITE = "#fff";
    const GREEN = "#71c07bcf";

    const CellBoard = styled.div`
        display: inline-flex;
        width: ${CELL_SIZE};
        height: ${CELL_SIZE};
        cursor: pointer;
        :where(&) {
            border: 1px ${GREEN} solid;
        }

        &.white {
            background-color: ${WHITE};
        }

        &.green {
            background-color: ${GREEN};
        }
        
        @media screen and (min-width: 453px) and (max-width: 532px) {
            width: ${ board.length < 10 ? CELL_SIZE : CELL_MEDIUM_SIZE };
            height: ${ board.length < 10 ? CELL_SIZE : CELL_MEDIUM_SIZE };
        }

        @media screen and (min-width: 401px) and (max-width: 452px) {
            width: ${ board.length < 9 ? CELL_SIZE : CELL_SMALL_SIZE };
            height: ${ board.length < 9 ? CELL_SIZE : CELL_SMALL_SIZE };
        }

        @media screen and (min-width: 333px) and (max-width: 400px) {
            width: ${ board.length < 6 ? CELL_SIZE : (board.length < 9 ? CELL_SMALL_SIZE : CELL_TINY_SIZE) };
            height: ${ board.length < 6 ? CELL_SIZE : (board.length < 9 ? CELL_SMALL_SIZE : CELL_TINY_SIZE) };
        }

        @media screen and (min-width: 303px) and (max-width: 332px) {
            width: ${ board.length < 6 ? CELL_MEDIUM_SIZE : (board.length < 8 ? CELL_SMALL_SIZE : (board.length < 10 ? CELL_TINY_SIZE : CELL_SUPER_TINY_SIZE)) };
            height: ${ board.length < 6 ? CELL_MEDIUM_SIZE : (board.length < 8 ? CELL_SMALL_SIZE : (board.length < 10 ? CELL_TINY_SIZE : CELL_SUPER_TINY_SIZE)) };
        }

        @media screen and (max-width: 302px) {
            width: ${ board.length < 6 ? CELL_MEDIUM_SIZE : (board.length < 8 ? CELL_SMALL_SIZE : CELL_SUPER_TINY_SIZE) };
            height: ${ board.length < 6 ? CELL_MEDIUM_SIZE : (board.length < 8 ? CELL_SMALL_SIZE : CELL_SUPER_TINY_SIZE) };
        }
    `

    return (
        <Grid item xs={12} lg={7} justifyContent='center' id='grid-board'>
            {board.map((row, rowIdx) =>
                <div key={rowIdx} className={getRowClassNames(rowIdx)}>{
                    row.map((col, colIdx) =>
                        <CellBoard key={`${rowIdx}-${colIdx}`} className={getCellClassNames(rowIdx, colIdx)} 
                            tabIndex={0} 
                            onMouseDown={(e: any) => setQueen(e, rowIdx, colIdx)}></CellBoard>
                    )}
                </div>
            )}
        </Grid>
    )
}

export default BoardView;