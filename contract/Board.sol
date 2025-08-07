// SPDX-License-Identifier: MIT

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

pragma solidity ^0.8.20;

contract Board is Ownable {

    constructor(address initialOwner) Ownable(initialOwner) {}

    struct Message {
        address sender;
        string message;
        uint id;
        uint date;
    }

    struct MessageWithCount {
        address sender;
        string message;
        uint id;
        uint senderCount;
        uint date;
    }

    Message[] public messages;
    uint public totalMessages;
    mapping(address => uint) public count;
    mapping (address => uint) public lastMessage;

    event MessageWritten(uint id, address name, string message, uint date, uint count);

    function write(string memory message) public payable  {

        // platform fee 0.001
        require(msg.value >= 0.00025 ether, "Insufficient fee");

        // check if message is less than 128 char
        bytes memory messageBytes = bytes(message);
        require(messageBytes.length <= 140, "Message too long");
        require(messageBytes.length > 0, "Message too short");
        require(block.timestamp - lastMessage[msg.sender] > 86_400 , "Wait 24 hours");
        // require(block.timestamp - lastMessage[msg.sender] > 24 hours , "Wait 24 hours");

        Message memory newMessage = Message({
            sender: msg.sender,
            message: message,
            id: totalMessages + 1,
            date: block.timestamp
        });

        totalMessages += 1;
        messages.push(newMessage);
        count[msg.sender] += 1;
        lastMessage[msg.sender] = block.timestamp;
    
        emit MessageWritten(newMessage.id, newMessage.sender, newMessage.message, newMessage.date, count[msg.sender]);
    }



    function getMessages(uint offset, uint limit) public view returns (MessageWithCount[] memory) {
    uint numMessages = messages.length;

    if (offset >= numMessages) {
        MessageWithCount[] memory paginatedMessages1 = new MessageWithCount[](1);
        return paginatedMessages1; // nothing to return
    }

    uint end = offset + limit;
    if (end > numMessages) {
        end = numMessages;
    }

    uint countToReturn = end - offset;
    MessageWithCount[] memory paginatedMessages = new MessageWithCount[](countToReturn);

    for (uint i = 0; i < countToReturn; i++) {
        Message memory msgData = messages[numMessages - offset - i - 1];
        paginatedMessages[i] = MessageWithCount({
            sender: msgData.sender,
            message: msgData.message,
            id: msgData.id,
            senderCount: count[msgData.sender],
            date: msgData.date
        });
    }

    return paginatedMessages;
}


    // withdraw eth
    function withdraw() external onlyOwner {
        uint balance = address(this).balance;
        require(balance > 0, "No Ether to withdraw");

        (bool success, ) = owner().call{value: balance}("");
        require(success, "Transfer failed");
    }
}
