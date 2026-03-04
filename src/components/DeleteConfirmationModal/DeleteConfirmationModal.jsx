import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Image,
} from "@heroui/react";
import { AlertTriangle, X, Trash2 } from "lucide-react";

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Deletion",
  description = "Are you sure you want to remove this item? This action cannot be undone.",
 
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      placement="center"
      classNames={{
        backdrop: "bg-gray-900/50",
        wrapper: "overflow-y-auto",
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            {/* Modal Header */}
            <ModalHeader className="flex items-center justify-between gap-2 pb-0">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-red-500" />
                <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
              </div>
              <Button
                isIconOnly
                variant="light"
                onPress={onClose}
                className="text-gray-400 hover:text-gray-500"
                size="sm"
              >
                <X className="h-6 w-6" />
              </Button>
            </ModalHeader>

            {/* Modal Content */}
            <ModalBody className="pt-4">
              <p className="text-gray-600">{description}</p>

              {/* Product Info (Optional)
              {item && (
                <div className="mt-4 flex items-center gap-4 rounded-lg bg-gray-50 p-4">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-md object-cover"
                    />
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    {item.quantity && (
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    )}
                  </div>
                </div>
              )} */}
            </ModalBody>

            {/* Modal Footer */}
            <ModalFooter className="justify-end gap-4">
              <Button
                variant="bordered"
                onPress={onClose}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                isDisabled={loading}
              >
                Cancel
              </Button>
              <Button
                color="danger"
                onPress={onConfirm}
                startContent={<Trash2 className="h-4 w-4" />}
                className="bg-red-600 hover:bg-red-700"
                isLoading={loading}
              >
                Remove Item
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
