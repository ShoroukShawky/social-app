import React from 'react'
import {Modal, ModalContent,  ModalHeader,  ModalBody,  ModalFooter,  Button,  useDisclosure, addToast,} from "@heroui/react";

export default function ModelComponents({ isDeleting, isOpen ,onOpenChange ,title, deletFunction}) {
  return <>
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>
          <ModalBody>
            <p>Are you sure? You won't be able to revert this!</p>
          </ModalBody>
          <ModalFooter>
            <Button color="default" variant="light" onPress={onClose}>
              Cancle
            </Button>
            <Button isLoading={isDeleting} color="danger" onPress={() => deletFunction(onClose)}>
              Delete
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  </Modal>
  </>

}
