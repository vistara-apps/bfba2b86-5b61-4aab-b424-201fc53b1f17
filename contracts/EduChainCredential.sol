// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title EduChainCredential
 * @dev ERC721 token contract for issuing verifiable educational credentials on Base
 */
contract EduChainCredential is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    // Credential types
    enum CredentialType {
        COURSE_COMPLETION,
        MODULE_COMPLETION,
        SKILL_BADGE,
        COMMUNITY_CONTRIBUTION
    }

    // Credential metadata
    struct CredentialMetadata {
        address recipient;
        address issuer;
        CredentialType credentialType;
        string courseId;
        string title;
        string description;
        uint256 issueDate;
        uint256 expiryDate; // 0 for no expiry
        bool isValid;
    }

    // Mapping from token ID to credential metadata
    mapping(uint256 => CredentialMetadata) public credentials;

    // Mapping from recipient to their credentials
    mapping(address => uint256[]) public recipientCredentials;

    // Events
    event CredentialIssued(
        uint256 indexed tokenId,
        address indexed recipient,
        address indexed issuer,
        CredentialType credentialType,
        string courseId
    );

    event CredentialRevoked(uint256 indexed tokenId, string reason);

    constructor() ERC721("EduChain Credential", "EDU721") {}

    /**
     * @dev Issue a new credential
     * @param recipient Address of the credential recipient
     * @param credentialType Type of credential being issued
     * @param courseId ID of the course/module
     * @param title Title of the credential
     * @param description Description of the achievement
     * @param tokenURI URI for the credential metadata
     * @param expiryDate Expiry timestamp (0 for no expiry)
     */
    function issueCredential(
        address recipient,
        CredentialType credentialType,
        string memory courseId,
        string memory title,
        string memory description,
        string memory tokenURI,
        uint256 expiryDate
    ) external onlyOwner returns (uint256) {
        require(recipient != address(0), "Invalid recipient address");

        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();

        _safeMint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);

        credentials[tokenId] = CredentialMetadata({
            recipient: recipient,
            issuer: msg.sender,
            credentialType: credentialType,
            courseId: courseId,
            title: title,
            description: description,
            issueDate: block.timestamp,
            expiryDate: expiryDate,
            isValid: true
        });

        recipientCredentials[recipient].push(tokenId);

        emit CredentialIssued(tokenId, recipient, msg.sender, credentialType, courseId);

        return tokenId;
    }

    /**
     * @dev Revoke a credential
     * @param tokenId ID of the credential to revoke
     * @param reason Reason for revocation
     */
    function revokeCredential(uint256 tokenId, string memory reason) external onlyOwner {
        require(_exists(tokenId), "Credential does not exist");
        require(credentials[tokenId].isValid, "Credential already revoked");

        credentials[tokenId].isValid = false;

        emit CredentialRevoked(tokenId, reason);
    }

    /**
     * @dev Check if a credential is valid and not expired
     * @param tokenId ID of the credential to check
     */
    function isCredentialValid(uint256 tokenId) external view returns (bool) {
        if (!_exists(tokenId)) return false;

        CredentialMetadata memory credential = credentials[tokenId];
        if (!credential.isValid) return false;

        // Check expiry
        if (credential.expiryDate > 0 && block.timestamp > credential.expiryDate) {
            return false;
        }

        return true;
    }

    /**
     * @dev Get all credentials for a recipient
     * @param recipient Address of the recipient
     */
    function getRecipientCredentials(address recipient) external view returns (uint256[] memory) {
        return recipientCredentials[recipient];
    }

    /**
     * @dev Get credential metadata
     * @param tokenId ID of the credential
     */
    function getCredentialMetadata(uint256 tokenId) external view returns (CredentialMetadata memory) {
        require(_exists(tokenId), "Credential does not exist");
        return credentials[tokenId];
    }

    /**
     * @dev Override tokenURI to include validity check
     */
    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        require(_exists(tokenId), "Credential does not exist");
        return super.tokenURI(tokenId);
    }

    /**
     * @dev Override supportsInterface
     */
    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    /**
     * @dev Burn function for credential owners
     */
    function burn(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "Only credential owner can burn");
        _burn(tokenId);
        credentials[tokenId].isValid = false;
    }
}

