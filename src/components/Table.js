import React from 'react'
import Columns from './Columns'

function Table() {
    return (
        <table>
            <tbody>
                <tr>
                    <Columns /> {/* This column component will trow out an error saying that td cant be a child of div. */}
                </tr>
            </tbody>
        </table>
    )
}

export default Table