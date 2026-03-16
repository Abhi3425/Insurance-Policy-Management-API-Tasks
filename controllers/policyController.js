const Policy = require('../models/Policy');

// Create a new policy
exports.createPolicy = async (req, res) => {
    try {
        const policy = new Policy(req.body);
        const savedPolicy = await policy.save();
        return res.status(201).json(savedPolicy);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Policy number already exists' });
        }
        return res.status(400).json({ error: error.message });
    }
};

// Get all policies with filtering and pagination
exports.getAllPolicies = async (req, res) => {
    try {
        const { policyType, isActive, page = 1, limit = 10 } = req.query;

        const query = {};
        if (policyType) query.policyType = policyType;
        if (isActive !== undefined) query.isActive = isActive === 'true';

        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;

        const policies = await Policy.find(query).skip(skip).limit(limitNum);
        const total = await Policy.countDocuments(query);

        return res.status(200).json({
            total,
            page: pageNum,
            limit: limitNum,
            policies,
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Get a policy by ID
exports.getPolicyById = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if ID is a valid hex string of 24 characters
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid policy ID format' });
        }

        const policy = await Policy.findById(id);
        if (!policy) {
            return res.status(404).json({ error: 'Policy not found' });
        }
        return res.status(200).json(policy);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Update a policy by ID
exports.updatePolicy = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid policy ID format' });
        }

        const policy = await Policy.findByIdAndUpdate(id, req.body, {
            new: true, // Return the updated document
            runValidators: true, // Run schema validation on update
        });

        if (!policy) {
            return res.status(404).json({ error: 'Policy not found' });
        }

        return res.status(200).json(policy);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Policy number already exists' });
        }
        return res.status(400).json({ error: error.message });
    }
};

// Delete a policy by ID
exports.deletePolicy = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid policy ID format' });
        }

        const policy = await Policy.findByIdAndDelete(id);

        if (!policy) {
            return res.status(404).json({ error: 'Policy not found' });
        }

        return res.status(200).json({ message: 'Policy deleted successfully' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
