import { param_parse } from './utils.js'
import { add_channel_via_msg, remove_channel_via_msg } from './channel_management.js'

export async function manual_command_handle(message) {
  let found_command = TEXT_COMMANDS.find(cmd => message.content.startsWith(cmd));
  if (message.content === "update")
		/*
		Get Live Update from the console.
		Check if the latest output from the OCI Script outputs an error to notify the user.
		*/ {

  }

  else if (found_command && message.channel.type != ChannelType.DM)
  // check if the command is found AND if it is a SERVER-ONLY command or not

  {
    processor(message, found_command)
  }
  else if (found_command && message.channel.type == ChannelType.DM)
  // check if the command is found AND if it is a CLIENT-ONLY command or not

  {
    // does nothing lol just adding this for reading in the future
  }


}



async function processor(message, found_command) {
  {
    let args = message.content.slice(found_command.length).trim().split(/\s+/)
    let parsed = param_parse(args);

    switch (found_command) {
      case 'add-channel':
        /*    
          Updating the channels list available for that server
          so that it can scales more than just hard coding it.
  
          It does not add DMs to the list.
  
          Usage:
          add channel => adds the current channel ur texting on
          add channel <Channel name? => adds the channel with the given name to the list;
        */

        // add_channel_via_msg(message.channel, parsed);
        break;

      case 'remove-channel':
        /* 
          Don't want that channel anymore? use this to delete
  
          Usage:
          remove channel => delete the current channel from the prerequisites file
          remove channel <Channel name> => deletes the channel with the given name;
        */

        // remove_channel_via_msg(message.channel, parsed)
        break;
      default:
        return;

    }
  }
}
