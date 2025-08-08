const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_URL = 'http://fs1.co.il/bus/phones/list.php';

router.get('/', async (req, res)=> {
    try{
      const {data } = await axios.get(API_URL)
res.json(data)  
    } catch (err) {
        res.status(500).json({ msg: "Error fetching phones", err});
    }




 })

 router.get('/single/:id', async (req,res) => {
try {
    const searchQ = req.query.s?.toLowerCase() || "";
    const { data } = await axios.get(API_URL);
    const filtered = data.filter(item =>
      item.name.toLowerCase().includes(searchQ) ||
      item.cpu.toLowerCase().includes(searchQ) ||
      item.gpu.toLowerCase().includes(searchQ)
    );
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ msg: "Search failed", err });
  }

})
module.exports = router