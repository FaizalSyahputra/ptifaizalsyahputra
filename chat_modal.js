// Chat Modal Functions
function openChatModal(productName) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'chatModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 20px;
        width: 90%;
        max-width: 500px;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
    `;

    // Modal header
    const modalHeader = document.createElement('div');
    modalHeader.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        border-bottom: 1px solid #ecf0f1;
        padding-bottom: 10px;
    `;

    const modalTitle = document.createElement('h3');
    modalTitle.textContent = `💬 Chat - ${productName}`;
    modalTitle.style.margin = '0';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #7f8c8d;
    `;
    closeBtn.onclick = () => document.body.removeChild(modal);

    modalHeader.appendChild(modalTitle);
    modalHeader.appendChild(closeBtn);

    // Chat messages container
    const chatMessages = document.createElement('div');
    chatMessages.id = 'chatMessages';
    chatMessages.style.cssText = `
        flex: 1;
        overflow-y: auto;
        border: 1px solid #ecf0f1;
        border-radius: 10px;
        padding: 10px;
        margin-bottom: 15px;
        max-height: 300px;
        background: #f8f9fa;
    `;

    // Add some sample messages
    chatMessages.innerHTML = `
        <div style="margin-bottom: 10px;"><strong>Anda:</strong> Halo.</div>
        <div style="margin-bottom: 10px;"><strong>Chatbot:</strong> Halo! Ada yang bisa saya bantu terkait ${productName}?</div>
        <div style="margin-bottom: 10px;"><strong>Anda:</strong> Saya tertarik dengan produk ini. Stok masih ada?</div>
        <div style="margin-bottom: 10px;"><strong>Chatbot:</strong> Ya, masih tersedia! Kondisi sangat baik dan bergaransi.</div>
    `;

    // Chat input container
    const chatInputContainer = document.createElement('div');
    chatInputContainer.style.cssText = `
        display: flex;
        gap: 10px;
    `;

    const chatInput = document.createElement('input');
    chatInput.type = 'text';
    chatInput.placeholder = 'Ketik pesan...';
    chatInput.style.cssText = `
        flex: 1;
        padding: 10px;
        border: 1px solid #ecf0f1;
        border-radius: 8px;
        font-size: 14px;
    `;

    const sendBtn = document.createElement('button');
    sendBtn.textContent = 'Kirim';
    sendBtn.className = 'btn';
    sendBtn.onclick = () => {
        if (chatInput.value.trim()) {
            const newMessage = document.createElement('div');
            newMessage.style.marginBottom = '10px';
            newMessage.innerHTML = `<strong>Anda:</strong> ${chatInput.value}`;
            chatMessages.appendChild(newMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.value = '';

            // Simulate seller response after 2 seconds
            setTimeout(() => {
                const sellerResponse = document.createElement('div');
                sellerResponse.style.marginBottom = '10px';
                sellerResponse.innerHTML = '<strong>Penjual:</strong> Terima kasih atas pertanyaannya. Saya akan segera merespons!';
                chatMessages.appendChild(sellerResponse);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 2000);
        }
    };

    // Send message on Enter key
    chatInput.onkeypress = (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    };

    chatInputContainer.appendChild(chatInput);
    chatInputContainer.appendChild(sendBtn);

    // Assemble modal
    modalContent.appendChild(modalHeader);
    modalContent.appendChild(chatMessages);
    modalContent.appendChild(chatInputContainer);
    modal.appendChild(modalContent);

    // Add modal to body
    document.body.appendChild(modal);

    // Focus on input
    setTimeout(() => chatInput.focus(), 100);

    // Close modal when clicking outside
    modal.onclick = (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    };
}
