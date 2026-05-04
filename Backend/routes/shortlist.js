

const express = require('express');
const router = express.Router();
const Shortlist = require('../models/Shortlist');
const isAuth = require('../middleware/auth');






// adding
// GET user's shortlist with careers
router.get('/', isAuth, async (req, res) => {
  try {
    let shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (!shortlist) {
      return res.json({ 
        success: true, 
        universities: [], 
        programs: [],
        careers: []
      });
    }
    
    res.json({ 
      success: true, 
      universities: shortlist.universities || [],
      programs: shortlist.programs || [],
      careers: shortlist.careers || []
    });
  } catch (error) {
    console.error('Error fetching shortlist:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

router.post('/university', isAuth, async (req, res) => {
  try {
    const { universityId, name, location, city, ranking } = req.body;
    
    let shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (!shortlist) {
      // Naya shortlist banao
      shortlist = new Shortlist({
        userId: req.userId,
        universities: [{
          universityId,
          name,
          location,
          city,
          ranking
        }],
        programs: []
      });
    } else {
      // Check if already exists
      const exists = shortlist.universities.some(
        u => u.universityId.toString() === universityId
      );
      
      if (exists) {
        return res.json({ 
          success: false, 
          message: 'Already in shortlist' 
        });
      }
      
      shortlist.universities.push({
        universityId,
        name,
        location,
        city,
        ranking
      });
    }
    
    await shortlist.save();
    res.json({ 
      success: true, 
      message: 'University added to shortlist' 
    });
  } catch (error) {
    console.error('Error adding to shortlist:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// ADD program to shortlist
router.post('/program', isAuth, async (req, res) => {
  try {
    const { programId, name, universityName, duration, fee, category } = req.body;
    
    let shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (!shortlist) {
      shortlist = new Shortlist({
        userId: req.userId,
        universities: [],
        programs: [{
          programId,
          name,
          universityName,
          duration,
          fee,
          category
        }]
      });
    } else {
      const exists = shortlist.programs.some(
        p => p.programId.toString() === programId
      );
      
      if (exists) {
        return res.json({ 
          success: false, 
          message: 'Already in shortlist' 
        });
      }
      
      shortlist.programs.push({
        programId,
        name,
        universityName,
        duration,
        fee,
        category
      });
    }
    
    await shortlist.save();
    res.json({ 
      success: true, 
      message: 'Program added to shortlist' 
    });
  } catch (error) {
    console.error('Error adding to shortlist:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// REMOVE university from shortlist
router.delete('/university/:universityId', isAuth, async (req, res) => {
  try {
    const shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (shortlist) {
      shortlist.universities = shortlist.universities.filter(
        u => u.universityId.toString() !== req.params.universityId
      );
      await shortlist.save();
    }
    
    res.json({ success: true, message: 'Removed from shortlist' });
  } catch (error) {
    console.error('Error removing from shortlist:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// REMOVE program from shortlist
router.delete('/program/:programId', isAuth, async (req, res) => {
  try {
    const shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (shortlist) {
      shortlist.programs = shortlist.programs.filter(
        p => p.programId.toString() !== req.params.programId
      );
      await shortlist.save();
    }
    
    res.json({ success: true, message: 'Removed from shortlist' });
  } catch (error) {
    console.error('Error removing from shortlist:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});









router.post('/career', isAuth, async (req, res) => {
  try {
    const { careerId, careerName, matchScore, category, reasoning } = req.body;
    
    let shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (!shortlist) {
      shortlist = new Shortlist({
        userId: req.userId,
        universities: [],
        programs: [],
        careers: [{
          careerId,
          careerName,
          matchScore,
          category,
          reasoning,
          addedAt: new Date()
        }]
      });
    } else {
      if (!shortlist.careers) shortlist.careers = [];
      
      const exists = shortlist.careers.some(c => c.careerId === careerId);
      if (exists) {
        return res.json({ success: false, message: 'Already in shortlist' });
      }
      
      shortlist.careers.push({ 
        careerId, 
        careerName, 
        matchScore, 
        category, 
        reasoning,
        addedAt: new Date() 
      });
    }
    
    await shortlist.save();
    res.json({ success: true, message: 'Career shortlisted successfully! ✅' });
  } catch (error) {
    console.error('Error adding career:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// REMOVE career from shortlist
router.delete('/career/:careerId', isAuth, async (req, res) => {
  try {
    const shortlist = await Shortlist.findOne({ userId: req.userId });
    
    if (shortlist && shortlist.careers) {
      shortlist.careers = shortlist.careers.filter(c => c.careerId !== req.params.careerId);
      await shortlist.save();
    }
    
    res.json({ success: true, message: 'Removed from shortlist' });
  } catch (error) {
    console.error('Error removing career:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;


