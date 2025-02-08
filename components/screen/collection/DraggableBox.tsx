import React from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
type Props = {
  list: string[];
  setList: (v: string[]) => void;
};

const listStyle = {
  background: "transparent",
  width: "auto",
  display: "flex",
  flexWrap: "wrap",
  gap: 4,
};

const DraggableBox = ({ list, setList }: Props) => {
  function onDragEnd(result: any) {
    const newItems = [...list];

    const [removed] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, removed);

    setList(newItems);
  }
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="droppable" direction="horizontal">
        {(provided: any, snapshot: any) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={listStyle}
            className="text-white "
          >
            {list?.length > 0
              ? list?.map((item, index) => (
                  <Draggable
                    key={index}
                    draggableId={`${item}-${index}`}
                    index={index}
                  >
                    {(provided: any, snapshot: any) => (
                      <Box
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        key={index}
                        className={`flex h-[35px] text-white  items-center gap-1 font-serif rounded bg-light-purple cursor-pointer px-2 py-1`}
                      >
                        <DragIndicatorIcon style={{ height: 20, width: 18 }} />
                        <Typography className="min-w-max whitespace-nowrap unselectable">
                          {item}
                        </Typography>
                      </Box>
                    )}
                  </Draggable>
                ))
              : "* Please select at least one metric."}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DraggableBox;
