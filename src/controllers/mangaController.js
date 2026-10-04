const express = require('express');
const pool = require('../db');

exports.getManga = async (req, res) => {
    try{
        const result = pool.query(
            "SELECT * from manga"
        );

        if (result.length > 0){
            return res.json(result)
        }

    } catch (error){
        res.status('404').json({error: err.message})
    }
}