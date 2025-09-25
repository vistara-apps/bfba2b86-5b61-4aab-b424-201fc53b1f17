// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title EduChainToken
 * @dev ERC20 token contract for EduChain rewards and incentives
 */
contract EduChainToken is ERC20, Ownable, ReentrancyGuard {
    // Reward types
    enum RewardType {
        STUDY_SESSION,
        COURSE_COMPLETION,
        PEER_REVIEW,
        COMMUNITY_CONTRIBUTION,
        TEACHER_REWARD
    }

    // Reward event
    event RewardDistributed(
        address indexed recipient,
        uint256 amount,
        RewardType rewardType,
        string metadata
    );

    // Authorized minters (can distribute rewards)
    mapping(address => bool) public authorizedMinters;

    // Total rewards distributed
    uint256 public totalRewardsDistributed;

    // Reward caps per type per day
    mapping(RewardType => uint256) public dailyRewardCaps;
    mapping(RewardType => mapping(uint256 => uint256)) public dailyRewardsDistributed; // day => amount

    // Constants
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10**18; // 1 billion tokens
    uint256 public constant INITIAL_SUPPLY = 100_000_000 * 10**18; // 100 million initial supply

    modifier onlyAuthorizedMinter() {
        require(authorizedMinters[msg.sender] || msg.sender == owner(), "Not authorized to mint rewards");
        _;
    }

    constructor() ERC20("EduChain Token", "EDU") {
        _mint(msg.sender, INITIAL_SUPPLY);

        // Set default daily reward caps
        dailyRewardCaps[RewardType.STUDY_SESSION] = 1000 * 10**18; // 1000 EDU per day
        dailyRewardCaps[RewardType.COURSE_COMPLETION] = 5000 * 10**18; // 5000 EDU per day
        dailyRewardCaps[RewardType.PEER_REVIEW] = 500 * 10**18; // 500 EDU per day
        dailyRewardCaps[RewardType.COMMUNITY_CONTRIBUTION] = 2000 * 10**18; // 2000 EDU per day
        dailyRewardCaps[RewardType.TEACHER_REWARD] = 10000 * 10**18; // 10000 EDU per day
    }

    /**
     * @dev Authorize an address to distribute rewards
     * @param minter Address to authorize
     */
    function authorizeMinter(address minter) external onlyOwner {
        authorizedMinters[minter] = true;
    }

    /**
     * @dev Revoke authorization from a minter
     * @param minter Address to revoke
     */
    function revokeMinter(address minter) external onlyOwner {
        authorizedMinters[minter] = false;
    }

    /**
     * @dev Distribute rewards to a recipient
     * @param recipient Address to receive rewards
     * @param amount Amount of tokens to distribute
     * @param rewardType Type of reward
     * @param metadata Additional metadata about the reward
     */
    function distributeReward(
        address recipient,
        uint256 amount,
        RewardType rewardType,
        string memory metadata
    ) external onlyAuthorizedMinter nonReentrant {
        require(recipient != address(0), "Invalid recipient address");
        require(amount > 0, "Amount must be greater than 0");

        // Check daily reward cap
        uint256 today = block.timestamp / 86400; // Current day
        uint256 dailyTotal = dailyRewardsDistributed[uint256(rewardType)][today] + amount;
        require(dailyTotal <= dailyRewardCaps[rewardType], "Daily reward cap exceeded");

        // Check total supply
        require(totalSupply() + amount <= MAX_SUPPLY, "Would exceed max supply");

        // Mint and transfer tokens
        _mint(recipient, amount);

        // Update tracking
        totalRewardsDistributed += amount;
        dailyRewardsDistributed[uint256(rewardType)][today] = dailyTotal;

        emit RewardDistributed(recipient, amount, rewardType, metadata);
    }

    /**
     * @dev Batch distribute rewards to multiple recipients
     * @param recipients Array of addresses to receive rewards
     * @param amounts Array of token amounts
     * @param rewardType Type of reward (same for all)
     * @param metadata Additional metadata
     */
    function batchDistributeReward(
        address[] memory recipients,
        uint256[] memory amounts,
        RewardType rewardType,
        string memory metadata
    ) external onlyAuthorizedMinter nonReentrant {
        require(recipients.length == amounts.length, "Arrays length mismatch");
        require(recipients.length > 0, "Empty recipients array");

        uint256 today = block.timestamp / 86400;
        uint256 totalAmount = 0;

        // Calculate total and check caps
        for (uint256 i = 0; i < amounts.length; i++) {
            require(recipients[i] != address(0), "Invalid recipient address");
            require(amounts[i] > 0, "Amount must be greater than 0");
            totalAmount += amounts[i];
        }

        uint256 dailyTotal = dailyRewardsDistributed[uint256(rewardType)][today] + totalAmount;
        require(dailyTotal <= dailyRewardCaps[rewardType], "Daily reward cap exceeded");
        require(totalSupply() + totalAmount <= MAX_SUPPLY, "Would exceed max supply");

        // Distribute rewards
        for (uint256 i = 0; i < recipients.length; i++) {
            _mint(recipients[i], amounts[i]);
            emit RewardDistributed(recipients[i], amounts[i], rewardType, metadata);
        }

        // Update tracking
        totalRewardsDistributed += totalAmount;
        dailyRewardsDistributed[uint256(rewardType)][today] = dailyTotal;
    }

    /**
     * @dev Update daily reward cap for a reward type
     * @param rewardType Type of reward
     * @param newCap New daily cap
     */
    function updateDailyRewardCap(RewardType rewardType, uint256 newCap) external onlyOwner {
        dailyRewardCaps[rewardType] = newCap;
    }

    /**
     * @dev Get daily rewards distributed for a specific day and reward type
     * @param rewardType Type of reward
     * @param day Day timestamp (block.timestamp / 86400)
     */
    function getDailyRewardsDistributed(RewardType rewardType, uint256 day) external view returns (uint256) {
        return dailyRewardsDistributed[uint256(rewardType)][day];
    }

    /**
     * @dev Burn tokens (for deflationary mechanisms)
     * @param amount Amount to burn
     */
    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
    }

    /**
     * @dev Emergency pause/unpause (if needed)
     */
    bool public paused = false;

    function pause() external onlyOwner {
        paused = true;
    }

    function unpause() external onlyOwner {
        paused = false;
    }

    modifier whenNotPaused() {
        require(!paused, "Contract is paused");
        _;
    }

    // Apply pause modifier to reward distribution
    function distributeReward(
        address recipient,
        uint256 amount,
        RewardType rewardType,
        string memory metadata
    ) external onlyAuthorizedMinter nonReentrant whenNotPaused {
        // ... existing implementation
    }

    function batchDistributeReward(
        address[] memory recipients,
        uint256[] memory amounts,
        RewardType rewardType,
        string memory metadata
    ) external onlyAuthorizedMinter nonReentrant whenNotPaused {
        // ... existing implementation
    }
}

