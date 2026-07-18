function ConfirmModal({
    title,
    message,
    onConfirm,
    onCancel,
}) {
    return(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">

                <h2 className="text-xl font-bold text-gray-800 mb-3">
                    {title}
                </h2>

                <p className="text-gray-600 mb-6">
                    {message}
                </p>

                <div className="flex-justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        Delete

                    </button>
                </div>

            </div>

        </div>
    );
}

export default ConfirmModal;
