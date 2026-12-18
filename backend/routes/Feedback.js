const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Fetch all feedback
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM public.feedbacks ORDER BY id');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Fetch feedback by id
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM public.feedbacks WHERE id=$1',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Feedback not found'
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add New Feedback
router.post('/',async(req,res)=>{
    try{
        const{text,rating}=req.body;
        const result=await pool.query(`Insert into public.feedbacks(text,rating)
            values($1,$2)
            Returning *`,
        [text,rating]);
        res.status(201).json(result.rows[0]);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

// Update Feedback
router.put('/:id',async(req,res)=>{
    try{
        const{text,rating}=req.body;
        const result=await pool.query(
            `UPDATE public.feedbacks
            set text=$1,
            rating=$2,
            updated_at=CURRENT_TIMESTAMP 
            where id=$3
            Returning *`,
            [text,rating,req.params.id]
        );
        if(result.rows.length===0)
        {
            return res.status(404).json({
                message:'Feedback not found'
            });
        }
        res.json(result.rows[0])
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});
// Delete feedback
router.delete('/:id',async(req,res)=>{
    try{
        const result=await pool.query(
            'DELETE FROM public.feedbacks where id =$1 Returning *',
            [req.params.id]
        );
        if(result.rows.length===0){
            return res.status(404).json({
                message:"Feedback not found"
            });
        }
        res.json({
            message:'Feedback deleted successfully',
            deletedFeedback:result.rows[0]
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

module.exports = router;