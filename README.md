# @hcvision/n8n-nodes-ickv

This is an n8n community node package. It lets you use the hc:VISION ICKV services in your n8n workflows.

ICKV is the customer communication platform of [hc:VISION](https://hc-vision.de/). The services are installed on the customer's own infrastructure, so you need access to an existing ICKV installation.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Usage](#usage)
[Compatibility](#compatibility)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

The **ICKV** node has three resources, each with the operation **Create**:

- **Contact Entry**: create a contact entry
- **Message**: create a message for a recipient
- **Ticket**: create a ticket

## Credentials

The node needs two credentials: **ICKV API URLs** and one OAuth2 credential. The values depend on your installation, so ask its administrator.

### ICKV API URLs

- **API Base URL**: the URL of the ICKV API gateway.
- **Health Check Path** and the **API Base Path** fields are prefilled with the defaults of the ICKV services. Change them only if your installation uses other paths.

### OAuth2 credential

The ICKV services authorize requests with OAuth2 tokens of the identity provider configured in your installation. Both OAuth2 credentials ask for the same values:

- **Client ID** and **Client Secret**: an OAuth2 client of that identity provider.
- **Authorization URL** (PKCE only) and **Access Token URL**: the endpoints of the identity provider.
- **Scope**: the scopes below are prefilled. The client must be allowed to use them; remove the ones you do not need.

- `hcv:ickv:kontaktcenter`
- `hcv:ickv:postfach:write`
- `hcv:ickv:tickets-api`

Choose the **Authentication** of the node by how the workflow runs:

- **Client Credentials** (credential **ICKV Employee IAM**): for workflows that run unattended, such as scheduled or webhook-triggered ones. Requests are made as the client itself, so the client needs a client secret.
- **User Sign-In (PKCE)** (credential **ICKV Employee IAM - User Sign-In (PKCE)**): for workflows that act as a signed-in employee. The n8n OAuth redirect URL (`https://<your-n8n>/rest/oauth2-credential/callback`) must be allowed for the client. The client secret is only needed for confidential clients.

## Usage

Create a ticket:

1. Add the **ICKV** node to your workflow.
2. Set **Authentication** to **Client Credentials** or **User Sign-In (PKCE)** (see above) and select the credentials **ICKV API URLs** and the matching OAuth2 credential.
3. Set **Resource** to **Ticket** and **Operation** to **Create**.
4. Enter the **Ticket Type** (ID of the ticket type) and the **HCV UID** (GUID of the person the ticket belongs to).
5. Execute the node. The output contains the ID, state and category of the created ticket.

Creating a contact entry or a message works the same way with the resources **Contact Entry** and **Message**.

Where an operation offers **Simplify**, it limits the output to the most relevant fields. Disable it to receive the complete response.

## Compatibility

Built against hc:VISION ICKV 0.2.3. Use a matching ICKV installation.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [hc:VISION](https://hc-vision.de/)
