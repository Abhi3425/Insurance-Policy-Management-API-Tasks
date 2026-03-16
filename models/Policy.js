const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
    policyNumber: {
        type: String,
        required: [true, 'Policy number is required'],
        unique: true,
        trim: true,
    },
    policyHolderName: {
        type: String,
        required: [true, 'Policy holder name is required'],
        trim: true,
    },
    policyType: {
        type: String,
        required: [true, 'Policy type is required'],
        trim: true,
    },
    premiumAmount: {
        type: Number,
        required: [true, 'Premium amount is required'],
        min: [0, 'Premium amount must be positive'],
    },
    startDate: {
        type: Date,
        required: [true, 'Start date is required'],
    },
    endDate: {
        type: Date,
        required: [true, 'End date is required'],
        validate: {
            validator: function (value) {
                // Only validate if both startDate and endDate are present
                if (!this.startDate || !value) return true;
                return value > this.startDate;
            },
            message: 'End date must be after start date',
        },
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
});

const Policy = mongoose.model('Policy', policySchema);

module.exports = Policy;
